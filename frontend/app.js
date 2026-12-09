    
    
    
    const categoria = document.getElementById('categorias')
    const monto = document.getElementById("monto")
    const fecha = document.getElementById("fecha")
    fetch('http://localhost:4000/api/categorias')
    .then(repuesta => repuesta.json())
    .then(datos =>{

        for(i=0; i< datos.length; i++){
            categorias.innerHTML += `<option>${datos[i].nombre}</option>`
        }
        })  


const gastos = document.getElementById('registros')
fetch('http://localhost:4000/api/gastos')
.then(repuesta => repuesta.json())
.then(datos =>{

    for(i=0; i< datos.length; i++){
        gastos.innerHTML += ` <div class="hijo">

            <div id="registro">

                <span>${datos[i].monto}</span>
                <span>${datos[i].categoria}</span>
             
               
            </div>
        </div>`
        
    }
    })  


  function guardarGastos(){
   
   const formulario = {
   monto: monto.valueAsNumber,
   fecha: fecha.value,
  categoria: categoria.value
   }
   
    fetch("http://localhost:4000/api/gastos",{
      method: 'POST',
      headers:{
        'Content-Type': 'aplication/json'
      },
      body: JSON.stringify(formulario)

    })

    
  
  }