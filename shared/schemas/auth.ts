import { z } from 'zod'

export const adminLoginSchema = z.object({
  email: z
    .string({ error: 'Email wajib diisi.' })
    .trim()
    .email('Masukkan alamat email yang valid.'),
  password: z
    .string({ error: 'Kata sandi wajib diisi.' })
    .min(8, 'Kata sandi minimal 8 karakter.'),
})

export type AdminLoginInput = z.infer<typeof adminLoginSchema>
