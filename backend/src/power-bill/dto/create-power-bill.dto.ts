import { IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { PaymentMethod, PaymentStatus } from "../../../generated/prisma/index.js";

export class CreatePowerBillDto {
    @IsString()
    @IsNotEmpty()
    meterId: string

    @IsString()
    @IsNotEmpty()
    monthlyBill: string

    @IsOptional()
    @IsEnum(PaymentMethod)
    paymentMethod?: PaymentMethod

    @IsOptional()
    @IsEnum(PaymentStatus)
    paymentStatus?: PaymentStatus

    @IsString()
    @IsNotEmpty()
    receipt: string

}
