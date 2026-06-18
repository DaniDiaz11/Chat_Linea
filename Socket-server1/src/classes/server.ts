import express from 'express';
import { SERVER_PORT } from '../global/environment';
import socketIO from 'socket.io';
import http from 'http';
import cors from 'cors';

import * as socket from '../sockets/socket';

export default class Server {

    private static _intance: Server;

    public app: express.Application;
    public port: number;

    public io: socketIO.Server;
    private httpServer: http.Server;

    private constructor() {

        this.app = express();
        this.port = SERVER_PORT;

        this.app.use(cors({ origin: 'http://localhost:4200' }));

        this.httpServer = new http.Server( this.app );
        this.io = socketIO( this.httpServer );

       
        this.io.origins('http://localhost:4200:*');

        this.escucharSockets();
    }

    public static get instance() {
        return this._intance || ( this._intance = new this() );
    }

    private escucharSockets() {

        console.log('Escuchando conexiones - sockets');

        this.io.on('connection', cliente => {

            console.log('Cliente conectado');

            socket.mensaje( cliente, this.io );
            socket.desconectar( cliente );

        });
    }

    start( callback: Function ) {
        this.httpServer.listen( this.port, callback );
    }
}