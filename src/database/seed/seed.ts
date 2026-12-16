import dbConn from "../../connection/database-connection.ts";
import { sqlTables } from "../structure/tables.ts";
import { getTriggerStatements } from "../structure/triggers.ts";
import { sqlUpdateTablesERP } from "../structure/update-tables-erp.ts";

export async function seed( ) {

    for(const i of sqlUpdateTablesERP ){
        try {
        const [rows ] = await dbConn.query(i)
        } catch (e) {
             console.log(e)
            continue;
        }
    }

    for( const i of sqlTables){
        try{
        const [rows ] = await dbConn.query(i)
        }catch(e){
            console.log(e)
            continue;
        }
    }
    for( const i of getTriggerStatements()){
        try{

        const [rows ] = await dbConn.query(i)
        }catch(e){
            console.log(e)
            continue;
        }
    }
    
}

await seed();