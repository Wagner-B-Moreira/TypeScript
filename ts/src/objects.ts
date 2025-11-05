// Define um novo tipo chamado "Order" (pedido)
type Order = {
    productId: string;  // Identificador do produto (tipo texto)
    price: number;      // Preço do produto (tipo número)
}

// Define um novo tipo chamado "User" (usuário)
type User = {
    firtName: string;   // Nome do usuário
    age: number;        // Idade do usuário
    email: string;      // E-mail do usuário
    password?: string;  // Senha (opcional — o "?" indica que pode ou não existir)
    orders: Order[];    // Lista de pedidos (um array de objetos do tipo "Order")
};

// Cria um objeto real do tipo "User"
const user: User = {
    firtName: 'jane',             // nome do usuário
    age: 20,                      // idade
    email: 'wagner@',             // e-mail
    password: '12345',            // senha (aqui está presente, mas poderia ser omitida)
    orders: [                     // lista de pedidos do usuário
        {
            productId: '1',       // ID do produto
            price: 200            // preço do produto
        }
    ],
};


const printLog = (message: string) => { }
printLog(user.password!)


// Unions 

type Author = {
    books: string[]
}

const author: Author & User = {
    age: 2,
    books: ['2'],
    email: 'wagner654321@gmail.com',
    firtName: 'wagner',
    orders: [],

}

// interfaces 

interface UserInterface {

    readonly fistName: string;
    email: string

}

const emailUser: UserInterface = {
    fistName: "wagner",
    email: "agner4321123@gmail.com"
}

interface AuthorInterface {
    books: string[];
}

const newAuthor: UserInterface & AuthorInterface = {

    fistName: "wagner",
    email: "agner4321123@gmail.com",
    books: [],

} 


