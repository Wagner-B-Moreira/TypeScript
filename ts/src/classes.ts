// ================================
// Definição da interface IPerson
// ================================

// A interface é como um "contrato".
// Ela define quais propriedades e métodos uma classe precisa ter obrigatoriamente.
interface IPerson {
    id: number;              // ID único da pessoa (tipo number)
    name: string;            // Nome da pessoa (tipo string)
    age: number;             // Idade da pessoa (tipo number)
    sayMyNmae(): string;     // Método que deve retornar uma string (ex: o nome)
}

// ================================
// Criação da classe Person
// ================================

// A classe "Person" IMPLEMENTA a interface IPerson.
// Isso significa que ela é obrigada a ter todas as propriedades e métodos
// definidos dentro da interface IPerson.
class Person implements IPerson {

    // "readonly" = somente leitura (não pode ser alterado depois que o objeto for criado)
    readonly id: number;

    // "protected" = acessível apenas dentro da classe e de subclasses
    protected name: string;

    // "private" = acessível apenas dentro da própria classe
    private age: number;

    // O construtor é executado automaticamente quando criamos um novo objeto da classe.
    // Ele serve para inicializar as propriedades com os valores passados.
    constructor(id: number, name: string, age: number) {
        this.id = id;       // Define o valor do ID
        this.name = name;   // Define o nome
        this.age = age;     // Define a idade
    }

    // Implementação do método definido na interface.
    // Aqui ele retorna o nome da pessoa.
    sayMyNmae(): string {
        return this.name;
    }

    // Método adicional que mostra a idade da pessoa.
    // Esse método não está na interface, mas pode ser criado livremente.
    sayMyAge(): string {
        return `Minha idade é ${this.age} anos.`;
    }
}

// ================================
// Criação de uma subclasse (herança)
// ================================

// "Employee" herda da classe "Person".
// Isso significa que ela possui tudo o que a classe "Person" tem.
class Employee extends Person {

    // O construtor da subclasse precisa chamar o "super()" para usar o construtor da classe mãe.
    constructor(id: number, name: string, age: number) {
        super(id, name, age); // chama o construtor da classe "Person"
    }

    // Método adicional que retorna o nome.
    // Pode acessar "name" porque ele é "protected" (visível em subclasses).
    whoAmI(): string {
        return `Eu sou o funcionário ${this.name}`;
    }
}

// ================================
// Criação e uso do objeto "person"
// ================================

// Aqui criamos uma nova instância (objeto) da classe Person.
const person = new Person(1, 'Wagner', 21);

// Exibindo os dados no console.
console.log('ID:', person.id);                   // Mostra o ID
console.log('Nome:', person.sayMyNmae());        // Chama o método que retorna o nome
console.log('Idade:', person.sayMyAge());        // Chama o método que retorna a idade

// Tentativa de alterar o ID (vai dar erro, pois é readonly)
// person.id = 2; // ❌ Erro: não é permitido alterar um campo "readonly"

// Mas podemos alterar o nome e a idade, pois não são readonly.
// OBS: "age" é private, então só pode ser alterada dentro da classe.
// Fora da classe, isso geraria erro. Então esse trecho é apenas ilustrativo.
(person as any).age = 22;   // (forçando a alteração apenas para exemplo)
(person as any).name = 'Wagner Moreira'; // (mesma coisa, forçando a alteração)

// Exibe novamente com os novos valores
console.log('Nome atualizado:', person.sayMyNmae());
console.log('Idade atualizada:', person.sayMyAge());

// ================================
// Testando a subclasse Employee
// ================================

const employee = new Employee(2, 'João', 30);
console.log(employee.whoAmI()); // Saída: "Eu sou o funcionário João"
console.log(employee.sayMyAge()); // Pode usar métodos herdados da classe "Person"
