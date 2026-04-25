import {
  convertDateToISO,
  loremIpsum,
  loremParagraph,
  separarNome,
} from "./util.js";

/**
 * Responsável por buscar e formatar dados de pessoa fake.
 */
export class PessoaService {
  /**
   * Gera uma pessoa fake usando a API 4Devs
   */
  static async gerarPessoaFake() {
    const API_ENDPOINT = "https://www.4devs.com.br/ferramentas_online.php";
    
    const headers = {
      "accept": "*/*",
      "content-type": "application/x-www-form-urlencoded",
    };

    const bodyParams = new URLSearchParams();
    bodyParams.append("acao", "gerar_pessoa");
    bodyParams.append("sexo", "I");
    bodyParams.append("pontuacao", "S");
    bodyParams.append("idade", "0");
    bodyParams.append("cep_estado", "");
    bodyParams.append("txt_qtde", "1");
    bodyParams.append("cep_cidade", "");

    const response = await fetch(API_ENDPOINT, {
      method: "POST",
      headers: headers,
      body: bodyParams.toString()
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new ApiError(`4devs - Fetch error : ${response.status} : ${errorText}`);
    }

    const data = await response.json();
    
    return Array.isArray(data) ? data[0] : data;
  }

  /**
   * Converte a resposta bruta da API para o formato usado no preenchimento do formulário
   */
  static formatarDadosPessoa(raw) {
    if (!raw?.nome) throw new FormatterError("Resposta inválida da API");

    const { primeiroNome, sobrenome } = separarNome(raw.nome);

    return {
      nomeCompleto: raw.nome,
      idate: raw.idade,
      primeiroNome,
      sobrenome,
      cpf: raw.cpf,
      rg: raw.rg,
      signo: raw.signo,
      nascimento: convertDateToISO(raw.data_nasc),
      sexo: raw.sexo,
      mae: raw.mae,
      pai: raw.pai,
      cep: raw.cep,
      endereco: raw.endereco,
      numero: raw.numero,
      bairro: raw.bairro,
      cidade: raw.cidade,
      estado: raw.estado,
      telefone: raw.telefone_fixo,
      celular: raw.celular,
      email: raw.email,
      senha: raw.senha,
      altura: raw.altura,
      tipoSanguineo: raw.tipo_sanguineo,
      cor: raw.cor,
      textarea: loremParagraph(),
      input: loremIpsum(),
    };
  }
}

/**
 * Custom errors for clarity
 */
class ApiError extends Error {
  constructor(message, status) {
    super(`${message} (status ${status})`);
    this.name = "ApiError";
  }
}

class FormatterError extends Error {
  constructor(message) {
    super(message);
    this.name = "FormatterError";
  }
}
