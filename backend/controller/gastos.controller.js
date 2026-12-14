const  modelo = require("../models/gastos.model")

class GastosController{

     static async obtenerGastos(req,res){
 
        const datos = await modelo.obtenerGastos()
        return res.json(
            datos
        )
              
     }


     static async crearGatos(req,res){
        const { monto,fecha,id_categoria} = req.body
        const nuevoGasto = await modelo.crearGastos({monto,fecha,id_categoria})
            return res.json(nuevoGasto  )

     }
     static async crearGatos(req, res) {
    console.log("BODY RECIBIDO:", req.body);

    const { monto, fecha, id_categoria } = req.body;

    const nuevoGasto = await modelo.crearGastos({
        monto,
        fecha,
        id_categoria
    });

    return res.json(nuevoGasto);
}
}



module.exports = GastosController
