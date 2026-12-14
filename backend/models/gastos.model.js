const database = require("../db/conexion_db")

class GastosModel{

    static async obtenerGastos(){

        const [resultadoDatos] = await database.query("SELECT registros.id_registro,registros.monto,registros.fecha,registros.tipo,categorias.nombre AS categoria FROM registros INNER JOIN categorias ON registros.id_categoria = categorias.id_categoria")
            

           
       console.log(resultadoDatos)
       return resultadoDatos
    }


 
static async crearGastos(gastos) {
    const [resultadoDatos] = await database.query(
        "INSERT INTO registros (monto, fecha, id_categoria) VALUES (?, ?, ?)",
        [gastos.monto, gastos.fecha, gastos.id_categoria]
    );

    return resultadoDatos;
}
}
 

 
module.exports = GastosModel
