import { validateSync } from 'class-validator'
import { type FieldsErrors, type ValidatorFields } from '@/domain/protocols/module-common/validator-fields'
import { type ValidationError } from '@nestjs/common'

export abstract class ClassValidatorFields<PropsValidated> implements ValidatorFields<PropsValidated> {
  errors: FieldsErrors | null = null
  validatedData: PropsValidated | null = null
  validate (data: object): boolean {
    const errors = validateSync(data, { whitelist: true, forbidNonWhitelisted: true })
    if (errors.length) { this.errors = this.extractErrors(errors) } else { this.validatedData = data as PropsValidated }
    return !errors.length
  }

  private extractErrors (errors: ValidationError[]): FieldsErrors {
    return errors.reduce<FieldsErrors>((acc, error) => {
      const field = error.property
      const constraints = Object.values(error.constraints ?? {})
      if (constraints.length) acc[field] = constraints
      return acc
    }, {})
  }
}
