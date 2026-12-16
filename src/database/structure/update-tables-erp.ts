import { databaseEventos, ESTOQUE, FINANCEIRO, PUBLICO, VENDAS } from "../../connection/database-connection.ts";


const publico = `\`${PUBLICO}\``;
const vendas = `\`${VENDAS}\``;
const estoque = `\`${ESTOQUE}\``;
const financeiro = `\`${FINANCEIRO}\``
    
export const sqlUpdateTablesERP = [
    ` ALTER TABLE  ${publico}.lotes_series  
    ADD COLUMN IF NOT EXISTS DATA_RECAD  timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp();`,
    ` ALTER TABLE ${publico}.cad_serv  
        ADD column IF NOT EXISTS  DATA_RECAD  timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp();`,
    ` ALTER TABLE ${publico}.cad_pgru 
     ADD column IF NOT EXISTS DATA_RECAD timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp();`,
    ` ALTER TABLE ${publico}.cad_pmar
        ADD column IF NOT EXISTS DATA_RECAD timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp();`,
    ` ALTER TABLE ${publico}.tipos_os
        ADD column IF NOT EXISTS DATA_RECAD timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp();`,
    //# estoque
    `  ALTER TABLE ${estoque}.lote_serie_setor
    ADD column IF NOT EXISTS DATA_RECAD timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp();`,
    `  ALTER TABLE ${estoque}.setores
      ADD column IF NOT EXISTS DATA_RECAD timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp();
    `,
    //# vendas
     `ALTER TABLE ${vendas}.requerimentos 
        ADD column IF NOT EXISTS DATA_RECAD timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp();
     `,
     `ALTER TABLE ${vendas}.cad_orca 
        ADD column IF NOT EXISTS DATA_RECAD timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp();
     `,
      `ALTER TABLE ${vendas}.cad_comp 
        ADD column IF NOT EXISTS DATA_RECAD timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp();
     `,
      `ALTER TABLE ${publico}.cad_serv 
        ADD column IF NOT EXISTS DATA_RECAD timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp();
     `,
      `ALTER TABLE ${publico}.cad_veic
        ADD column IF NOT EXISTS DATA_RECAD timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp();
     `,
    
      `ALTER TABLE ${publico}.tipos_os
        ADD column IF NOT EXISTS DATA_RECAD timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp();
     `
    
]