import z from "zod";
export declare class AuthSchema {
    static readonly login: z.ZodObject<{
        email: z.ZodEmail;
        password: z.ZodString;
    }, z.core.$strip>;
    static readonly register: z.ZodObject<{
        name: z.ZodString;
        password: z.ZodString;
        email: z.ZodString;
    }, z.core.$strip>;
}
//# sourceMappingURL=authSchema.d.ts.map