import { Injectable } from '@angular/core';
const io = require('socket.io-client');

@Injectable({ providedIn: 'root' })
export class SocketService {

  private socket: any;
  public username: string = '';

  constructor() {
    this.socket = io('http://localhost:5000');

    this.socket.on('connect', () => {
      console.log('✅ Conectado al servidor:', this.socket.id);
    });

    this.socket.on('connect_error', (err: any) => {
      console.error('❌ Error de conexión:', err.message);
    });
  }

  registrarUsuario(nombre: string) {
    this.username = nombre;
  }

  enviarMensaje(cuerpo: string) {
    const payload = { de: this.username, cuerpo };
    this.socket.emit('mensaje', payload);
  }

  onMensajeNuevo(callback: (payload: { de: string, cuerpo: string }) => void) {
    this.socket.on('mensaje-nuevo', callback);
  }
}