import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { InjectModel } from "@nestjs/mongoose";
import * as bcrypt from 'bcrypt'
import { Model } from "mongoose";
import { Account } from '../schemas/account.schema'
import { LoginDto, RegisterDto } from "../dto/auth.dto";

@Injectable()
export class AuthService {
    constructor(private readonly jwtService: JwtService,
        @InjectModel(Account.name) private readonly accountSchema: Model<Account>
    ) {}

    async register(dto: RegisterDto): Promise<string> {
        const hashPassword = await bcrypt.hash(dto.password, await bcrypt.genSalt())

        await this.accountSchema.create({email: dto.email, password: hashPassword})
        return "Created"
    }


    async login(dto: LoginDto): Promise<Record<string, string>> {
        const account = await this.accountSchema.findOne({email: dto.email})
        if(!account) throw new NotFoundException('Usuário ou senha inválido')
        
        const isMatch = await bcrypt.compare(dto.password, account.password)
        if(!isMatch) throw new BadRequestException('Usuário ou senha inválido')

        const payload = {sub: account.id, email: account.email}
        return {
            access_token: await this.jwtService.signAsync(payload)
        }
    }
}