class Animal {
    constructor(nome) {
        this.nome = nome;
    }

    emitirSom() {
        throw new Error ("Esse método deve ser implementado pelas subclasses");
    }
}

class Cachorro extends Animal {
    emitirSom() {
        return "woof, woof"
    }
}

class Gato extends Animal {
    emitirSom() {
        return "meow";
    }
}

const dog = new Cachorro("Rex");
const cat1 = new Gato("Mimi");
const cat2 = new Gato("Bola de pelo");

console.log(dog.nome, "-", dog.emitirSom());
console.log(cat1.nome, "-", cat1.emitirSom());
console.log(cat2.nome, "-", cat2.emitirSom());