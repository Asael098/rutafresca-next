import { NextResponse } from 'next/server';
import { QueryFailedError } from 'typeorm';
import { ZodError } from 'zod';

export class HttpError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = 'HttpError';
  }
}

export function parseNumericId(rawId: string): number {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(400, `El parámetro id '${rawId}' debe ser un entero positivo.`);
  }
  return id;
}

export function handleApiError(error: unknown) {
  if (error instanceof HttpError) {
    return NextResponse.json(
      {
        statusCode: error.statusCode,
        message: error.message,
      },
      { status: error.statusCode },
    );
  }

  if (error instanceof ZodError) {
    return NextResponse.json(
      {
        statusCode: 400,
        error: 'Validation Error',
        message: 'Datos de entrada inválidos.',
        details: error.issues.map((issue) => ({
          campo: issue.path.join('.'),
          mensaje: issue.message,
        })),
      },
      { status: 400 },
    );
  }

  if (error instanceof SyntaxError) {
    return NextResponse.json(
      {
        statusCode: 400,
        error: 'Bad Request',
        message: 'El cuerpo de la petición no es un JSON válido.',
      },
      { status: 400 },
    );
  }

  if (error instanceof QueryFailedError) {
    const driverError = error.driverError as {
      errorNum?: number;
      message?: string;
    };
    const errorNum = driverError?.errorNum;
    const rawMessage = driverError?.message || error.message;

    if (errorNum === 1 || rawMessage.includes('ORA-00001')) {
      return NextResponse.json(
        {
          statusCode: 409,
          error: 'Conflict',
          message: 'Ya existe un registro con ese valor único en Oracle.',
        },
        { status: 409 },
      );
    }

    if (errorNum === 2291 || rawMessage.includes('ORA-02291')) {
      return NextResponse.json(
        {
          statusCode: 400,
          error: 'Bad Request',
          message: 'La referencia (llave foránea) indicada no existe en la tabla padre.',
        },
        { status: 400 },
      );
    }

    if (errorNum === 2292 || rawMessage.includes('ORA-02292')) {
      return NextResponse.json(
        {
          statusCode: 409,
          error: 'Conflict',
          message:
            'No se puede eliminar el registro porque tiene registros dependientes en otra tabla.',
        },
        { status: 409 },
      );
    }

    if (errorNum === 2290 || rawMessage.includes('ORA-02290')) {
      return NextResponse.json(
        {
          statusCode: 400,
          error: 'Bad Request',
          message: 'Uno de los valores viola una restricción CHECK de Oracle.',
        },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        statusCode: 500,
        error: 'Oracle Query Error',
        message: 'Error al ejecutar la operación en Oracle.',
        detail: rawMessage,
      },
      { status: 500 },
    );
  }

  const message =
    error instanceof Error ? error.message : 'Error interno del servidor';
  return NextResponse.json(
    {
      statusCode: 500,
      error: 'Internal Server Error',
      message,
    },
    { status: 500 },
  );
}
