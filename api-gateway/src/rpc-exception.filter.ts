import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    /**
     * Los microservicios a veces envían el error con 'status' o 'statusCode'.
     * Si es una HttpException normal de Nest, usamos getStatus().
     * Si es un error que viene de un microservicio por TCP, buscamos exception.status.
     */
    const status = 
      exception instanceof HttpException
        ? exception.getStatus()
        : exception.status || exception.statusCode || HttpStatus.INTERNAL_SERVER_ERROR;

    const message = exception.message || exception.response?.message || 'Error interno en el microservicio';

    // Respondemos con un formato estándar y profesional
    response.status(status).json({
      success: false,
      statusCode: status,
      message: message,
      timestamp: new Date().toISOString(),
    });
  }
}
