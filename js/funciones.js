const inst = Vue.createApp({
    created(){
        if(document.querySelector("#contenedor")){
            this.cargarPersonajes();
            this.personajesFiltrados = this.personajes;
        }

        if(document.querySelector("#detalle")){
            this.obtenerPersonaje();
        }
    },
    data(){
        return{
            personajes:[],
            personajesFiltrados:[],
            seleccionarCategoria:'Todos',
            personaje:{} // para la página de detalle
        }
    },
    methods:{
        cargarPersonajes(){
            axios.get("https://dragonball-api.com/api/characters?limit=10").then(respuesta => {
                this.personajes = respuesta.data.items;
                console.log(respuesta);
                this.personajesFiltrados = this.personajes;
            });
        },
        filtrarPorCategoria(categoria){
            this.seleccionarCategoria = categoria;
            if(this.seleccionarCategoria == 'Todos'){
                this.personajesFiltrados = this.personajes;
            }
            else{
                this.personajesFiltrados = this.personajes.filter(personaje => personaje.race.includes(categoria));
            }
        },
    
        obtenerPersonaje(){
            const params = new URLSearchParams(window.location.search);
            const id = params.get("id");

            if(id){
                axios.get("https://dragonball-api.com/api/characters/" + id)
                .then(respuesta => {
                    this.personaje = respuesta.data;
                    console.log(respuesta);
                })
                .catch(error => console.log(error));
            }
        }
    },
});

// Montar según la página
if(document.querySelector("#contenedor")){
    inst.mount("#contenedor");
}

if(document.querySelector("#detalle")){
    inst.mount("#detalle");
}
