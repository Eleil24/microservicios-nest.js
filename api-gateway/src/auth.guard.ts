import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { ConfigService } from '@nestjs/config';

/**
 * Este es el "Guardaespaldas" de la aplicación.
 * Su función es interceptar las peticiones y verificar que el usuario
 * realmente tenga permiso para pasar antes de que lleguen al microservicio.
 */
@Injectable()
export class AuthGuard implements CanActivate {
  // Inyectamos el JwtService y el ConfigService
  constructor(
    private jwtService: JwtService,
    private configService: ConfigService
  ) { }

  /**
   * canActivate es el método que NestJS llama automáticamente.
   */
  async canActivate(context: ExecutionContext): Promise<boolean> {
    
    /**
     * context.switchToHttp():
     * Cambia al canal de HTTP para acceder a métodos web.
     */
    const httpContext = context.switchToHttp();

    /**
     * .getRequest():
     * Extraemos el objeto de la petición (donde vienen las cabeceras).
     */
    const request = httpContext.getRequest();

    // Extraemos el token que viene en el Header 'Authorization'
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('No se encontró el token de seguridad. Debes iniciar sesión.');
    }

    try {
      /**
       * .verifyAsync():
       * Ahora usamos la llave secreta desde las variables de entorno (.env)
       */
      const payload = await this.jwtService.verifyAsync(token, {
        secret: this.configService.get<string>('JWT_SECRET'),
      });

      // Guardamos los datos del usuario en la petición
      request['user'] = payload;
    } catch {
      throw new UnauthorizedException('El token es inválido o ha caducado.');
    }

    return true;
  }

  /**
   * Método auxiliar para extraer el token de la cabecera 'Authorization'.
   */
  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
