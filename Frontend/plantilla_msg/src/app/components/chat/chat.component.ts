import { Component, OnInit } from '@angular/core';
import { SocketService } from 'src/app/services/socket.service';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss']
})
export class ChatComponent implements OnInit {

  mensajes: { de: string, cuerpo: string }[] = [];
  textoInput: string = '';

  constructor(public socketService: SocketService) {}

  ngOnInit() {
   
    const nombre = prompt('¿Cuál es tu nombre?') || 'Anónimo';
    this.socketService.registrarUsuario(nombre);

    this.socketService.onMensajeNuevo((payload) => {
      this.mensajes.push(payload);
    });
  }

  enviar() {
    if (this.textoInput.trim()) {
      this.socketService.enviarMensaje(this.textoInput);
      this.textoInput = '';
    }
  }
}