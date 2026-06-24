export class Estoque {
    id: number;
    ferramenta_id: number;
    quantidade: number;
    estoqueMinimo: number;
    localizacao: String;

    constructor (
    id: number,
    ferramenta_id: number,
    quantidade: number,
    estoqueMinimo: number,
    localizacao: String,
    ){ 
        this.id = id;
        this.ferramenta_id = ferramenta_id;
        this.quantidade = quantidade;
        this.estoqueMinimo = estoqueMinimo;
        this.localizacao = localizacao;
    }
    validar(): string | null {

        if(this.ferramenta_id <=0){
            return "Tem que ser um numero valido!"
        }

        if(this.quantidade <=0){
            return "A quantidade nao pode ser negativa!"
        }        
        if(this.estoqueMinimo<=0){
            return "o estoque minimo nao pode ser menor que 0!"
        }
        if(!this.localizacao || this.localizacao.trim().length === 0){
            return "A localizacao é obrigatoria!"
        }
        return null;
    }      
 }