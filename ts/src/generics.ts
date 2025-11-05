const returnValue = <t>(value: t): t => value 

const message = returnValue<String>("Seja bem vindo")

const count = returnValue<number>(6)