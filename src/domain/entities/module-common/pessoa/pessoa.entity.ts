// model Endereco {
//   id          Int     @id @default(autoincrement()) @map("ID_ENDERECO")
//   idPessoa    Int     @map("ID_PESSOA")
//   logradouro  String  @map("LOGRADOURO")
//   numero      String  @map("NUMERO")
//   bairro      String  @map("BAIRRO")
//   cidade      String  @map("CIDADE")
//   uf          String  @map("UF") @db.VarChar(2)
//   cep         String  @map("CEP") @db.VarChar(8)
//   complemento String? @map("COMPLEMENTO")
//   isPrincipal Boolean @default(false) @map("IS_PRINCIPAL")
//   active      Boolean @default(true) @map("ACTIVE")

//   createdAt DateTime  @default(now()) @map("CREATED_AT")
//   updatedAt DateTime  @updatedAt @map("UPDATED_AT")
//   deletedAt DateTime? @map("DELETED_AT")

//   pessoa Pessoa @relation(fields: [idPessoa], references: [id])

//   @@map("ENDERECO")
// }

// model Telefone {
//   id          Int     @id @default(autoincrement()) @map("ID_TELEFONE")
//   idPessoa    Int     @map("ID_PESSOA")
//   numero      String  @map("NUMERO")
//   isPrincipal Boolean @default(false) @map("IS_PRINCIPAL")
//   active      Boolean @default(true) @map("ACTIVE")

//   createdAt DateTime  @default(now()) @map("CREATED_AT")
//   deletedAt DateTime? @map("DELETED_AT")

//   pessoa Pessoa @relation(fields: [idPessoa], references: [id])

//   @@map("TELEFONE")
// }

// model Pessoa {
//   id                   Int                  @id @default(autoincrement()) @map("ID_PESSOA")
//   nome                 String               @map("NOME")
//   razaoSocial          String?              @map("RAZAO_SOCIAL")
//   tipoPessoa           TipoPessoa           @map("TIPO_PESSOA")
//   documento            String               @unique @map("DOCUMENTO")
//   email                String?              @map("EMAIL_PRINCIPAL")
//   tipoContribuinteICMS TipoContribuinteICMS @map("TIPO_CONTRIBUINTE_ICMS")

//   active    Boolean   @default(true) @map("ACTIVE")
//   createdAt DateTime  @default(now()) @map("CREATED_AT")
//   updatedAt DateTime  @updatedAt @map("UPDATED_AT")
//   deletedAt DateTime? @map("DELETED_AT")

//   Endereco   Endereco[]
//   Telefone   Telefone[]
//   Cliente    Cliente?
//   Fornecedor Fornecedor?

//   @@map("PESSOA")
// }

// import { TipoContribuinteICMS } from "@/domain/enums/tipo-contribuinte-icms.enum";

// export type PessoaInputProps = {
//   id?: number | null;
//   nome: string;
//   razaoSocial?: string | null;
//   documento: string;
//   email: string | null;
//   tipoContribuinteICMS: TipoContribuinteICMS;
//   telefones?: string[];
//   enderecos?: EnderecoEntity[];

//   active?: boolean;
//   createdAt?: Date;
//   updatedAt?: Date;
// };

// export type PessoaProps = Omit<PessoaInputProps, 'documento' | 'emailPrincipal' | 'telefones'> & {
//   tipoPessoa: TipoPessoa;
//   documento: Documento;
//   emailPrincipal?: Email | null;
//   telefones?: Telefone[];
// };
