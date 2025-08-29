// Classe obstrata (abstração de Pokemon)
class Pokemon{

    constructor(nome, tipo, forteContra, fracoContra){
        this.nome = nome;
        this.tipo = tipo;
        this.forteContra = forteContra;
        this.fracoContra = fracoContra;
    }

    emitirSom() {
        throw new Error("Este método deve ser implementado pelas subclasses");
    }
}

//Classe herdeira Pikachu
class Pikachu extends Pokemon {
    emitirSom() {
        return `${this.nome} (Pikachu) está falando: Pika Pika! ⚡`;
    }
}

//Classe herdeira Eevee 
class Eevee extends Pokemon {
    emitirSom() {
        return `${this.nome} (Eevee) está falando Eeevee! ✨`;
    }
}

// Criando instâncias (objetos)

const pokebola1 = new Pikachu("Pikachu", "Elétrico", "Água", "Terra");
const pokebola2 = new Eevee("Eevee", "Normal", "Nenhum", "Lutador");
const pokebola3 = new Eevee("Eevee Shine", "Normal", "Nenhum", "Lutador");

// Testando
console.log(pokebola1.emitirSom());
console.log(pokebola2.emitirSom());
console.log(pokebola3.emitirSom());
