import 'dotenv/config'
import session from 'express-session'
import mysqlSession from 'express-mysql-session'
import pool from './db.js'

const MySQLStore = mysqlSession(session)

if (!process.env.SESSION_SECRET) {
    throw new Error('Chưa cấu hình SESSION_SECRET')
}

// Lưu session vào MySQL
const sessionStore = new MySQLStore({
    createDatabaseTable: true,
    expiration: 24 * 60 * 60 * 1000,
    clearExpired: true,
    checkExpirationInterval: 15 * 60 * 1000
}, pool)

await sessionStore.onReady()

// Cấu hình session
const sessionMiddleware = session({
    name: 'rong.sid',

    secret: process.env.SESSION_SECRET,

    store: sessionStore,

    resave: false,

    saveUninitialized: false,

    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax'
    }
})

export default sessionMiddleware