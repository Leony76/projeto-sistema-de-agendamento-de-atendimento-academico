import { Button } from '@frontend/components/button'
import { Input } from '@frontend/components/input'
import { useToast } from '@frontend/contexts/ToastContext';
import { studentRegisterHimselfSchema, type StudentRegistersHimselfFormData } from '@shared/schemas/studentRegistersHimself.schema';
import { AuthService } from '@frontend/services/auth.service';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom'
import { apiError } from '@frontend/utils/misc/apiError.util';
import { useAuth } from '@frontend/hooks/useAuth.hook';
import background from '@frontend/assets/professor_manager_background.webp';

const Register = (): React.JSX.Element => {

  const navigate = useNavigate();
  const { toast } = useToast();
  const { login } = useAuth(); 

  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm<StudentRegistersHimselfFormData>({
    resolver: zodResolver(studentRegisterHimselfSchema),
    defaultValues: {
      email          : '',
      password       : '',
      name           : '',
      ra             : '',
      repeatPassword : '',
    },
  });

  const handleRegister = async( data: StudentRegistersHimselfFormData ): Promise<void> => {
    try {
      const response = await AuthService.studentRegisterHimself(data);

      if (response.success) {
        login(
          response.data.token,
          response.data.user,
        );

        navigate('/home', {
          state: {
            success: 'Cadastro realizado com sucesso!',
          }
        });
      }

    } catch (error:unknown) {
      toast(apiError(error), 'error');
    }
  };

  return (
    <div className='grid grid-cols-[1fr_450px] min-h-screen'>
      <div
      className="p-6 bg-cover bg-center"
      style={{
        backgroundImage: `
          linear-gradient(rgba(207, 250, 254, 0.5), #FFF7F2),
          url(${background})
        `
      }}
      >
        <h1 className='text-2xl font-bold text-orange-500 text-shadow-2xs'>
          Sistema de Agendamento Acadêmico Online
        </h1>
      </div>

      <div className='flex flex-col py-10 overflow-y-auto h-screen p-8 gap-3 justify-center items-center bg-orange-500/5 border-l border-orange-500'>
        <h2 className='text-3xl font-semibold text-orange-500'>
          Cadastro
        </h2>

        <Input.Default
          label='Nome completo'
          placeholder='Insira seu nome completo'
          type='text'
          error={errors.name?.message} 
          maxLength={255}
          {...register('name', {
            setValueAs: (v) => v.trim(), 
          })}
        />

        <Input.Default
          label='RA'
          placeholder='Insira seu RA'
          type='number'
          error={errors.ra?.message} 
          maxLength={11}
          min={0}
          {...register('ra', {
            setValueAs: (v) => v.trim(), 
          })}
        />

        <Input.Default
          label='E-mail'
          placeholder='Insira seu e-mail'
          type='email'
          error={errors.email?.message} 
          maxLength={255}
          {...register('email', {
            setValueAs: (v) => v.trim(), 
          })}
        />

        <Input.Default
          label='Senha'
          maxLength={50}
          placeholder='Insira sua senha'
          error={errors.password?.message} 
          type='password'
          {...register('password', {
            setValueAs: (v) => v.trim(), 
          })}
        />

        <Input.Default
          label='Repetir senha'
          maxLength={50}
          placeholder='Repita sua senha'
          error={errors.repeatPassword?.message} 
          type='password'
          {...register('repeatPassword', {
            setValueAs: (v) => v.trim(), 
          })}
        />

        <Button.Default
          label='Cadastrar'
          onClick={handleSubmit(handleRegister)}
          customStyle={{
            button: 'w-full'
          }}
        />
      
        <p className='flex gap-1 text-sm text-orange-500'>
          Já tem cadastro? 
          <Link className='text-cyan-500 underline' to={'/'}>
            Entre!
          </Link>
        </p>     
      </div>
    </div>
  )
}

export default Register