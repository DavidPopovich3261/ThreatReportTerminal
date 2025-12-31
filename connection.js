import { MongoClient } from "mongodb";
import 'dotenv/config'

let db
export async function connectdb(namedb) {
    if(db) return db
    const client =  new MongoClient(process.env.uri)
    await client.connect()
    db = client.db(namedb)    
    return db
}
// connectdb()
