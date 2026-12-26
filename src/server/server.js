import cors from 'cors'
import express from 'express'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const DATA_DIR = path.join(__dirname, 'data')

const app = express()
app.use(cors())
app.use(express.json())

const readDB = (fileName, fallback) => {
    try {
        return JSON.parse(fs.readFileSync(path.join(DATA_DIR, fileName), 'utf-8'))
    } catch {
        return fallback
    }
}

const writeDB = (fileName, data) => {
    fs.mkdirSync(DATA_DIR, { recursive: true })
    fs.writeFileSync(path.join(DATA_DIR, fileName), JSON.stringify(data, null, 2))
}

const generateId = (items) => {
    const maxId = items.length > 0
        ? Math.max(...items.map(item => Number(item.id)))
        : 0
    return maxId + 1
}

app.post('/api/emails', (req, res) => {
    const body = req.body

    if (!body.email) {
        return res.status(400).json({ error: 'email missing' })
    }

    const data = readDB('emailDB.json', { emails: [] })

    const newEntry = {
        id: generateId(data.emails),
        email: body.email,
    }

    data.emails = data.emails.concat(newEntry);

    writeDB('emailDB.json', data);

    res.status(200).send('ok');
})

app.get('/api/schedule', (req, res) => {
    const data = readDB('ClassScheduleDB.json', { schedule: [] })

    res.json(data.schedule);
})

app.post('/api/schedule', (req, res) => {
    const body = req.body

    if (!body.day || !body.class || !body.time) {
        return res.status(400).json({ error: 'day or class missing' })
    }

    const data = readDB('ClassScheduleDB.json', { schedule: [] })

    const newEntry = {
        id: generateId(data.schedule),
        day: body.day,
        class: body.class,
        time: body.time,
        club: body.club,
        trainer: body.trainer,
        studio: body.studio,
        desc: body.desc
    }
    data.schedule = data.schedule.concat(newEntry)

    writeDB('ClassScheduleDB.json', data);

    res.status(200).json(newEntry);

})

app.get('/api/clubs', (req, res) => {
    const data = readDB('clubsDB.json', [])

    res.json(Array.isArray(data) ? data : data.clubs || []);
})

app.post('/api/newUsers', (req, res) => {
    const body = req.body

    if (!body.firstName || !body.lastName || !body.contactNo || !body.email) {
        return res.status(400).json({ error: 'first name, last name, contact number, or email missing' })
    }

    const data = readDB('newUsers.json', { newUsers: [] })

    const emailExists = data.newUsers.some(u => u.email === body.email)
    const idExists = data.newUsers.some(u => u.idNo === body.idNo)

    if (emailExists) {
        return res.status(400).json({ error: 'email already registered' })
    }

    if (idExists) {
        return res.status(400).json({ error: 'ID number already registered' })
    }

    const newEntry = {
        id: generateId(data.newUsers),
        club: body.club,
        idNo: body.idNo,
        firstName: body.firstName,
        lastName: body.lastName,
        contactNo: body.contactNo,
        email: body.email
    }

    data.newUsers = data.newUsers.concat(newEntry)

    writeDB('newUsers.json', data);

    res.status(200).json(newEntry);
})

app.post('/api/signin', (req, res) => {
    const body = req.body

    if (!body.idNo || !body.email) {
        return res.status(400).json({ error: 'ID number or email missing' })
    }

    const data = readDB('newUsers.json', { newUsers: [] })

    const user = data.newUsers.find(u => u.idNo === body.idNo && u.email === body.email)

    if (!user) {
        return res.status(404).json({ error: 'No matching account found' })
    }

    res.status(200).json(user)
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
    console.log(`Server started on port${PORT}`)
})