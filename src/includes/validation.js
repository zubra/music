import {
  Form as VeeForm,
  Field as VeeField,
  defineRule,
  ErrorMessage,
  configure,
} from 'vee-validate'
import {
  required,
  min,
  max,
  alpha_spaces as alphaSpaces,
  email,
  min_value as minValue,
  max_value as maxValue,
  numeric,
  confirmed,
  not_one_of as excluded,
} from '@vee-validate/rules'

export default {
  install(app) {
    app.component('VeeForm', VeeForm)
    app.component('VeeField', VeeField)
    app.component('ErrorMessage', ErrorMessage)
    defineRule('required', required)
    defineRule('min', min)
    defineRule('max', max)
    defineRule('alpha_spaces', alphaSpaces)
    defineRule('email', email)
    defineRule('min_value', minValue)
    defineRule('max_value', maxValue)
    defineRule('numeric', numeric)
    defineRule('confirmed', confirmed)
    defineRule('not_one_of', excluded)
    configure({
      generateMessage: (ctx) => {
        const messages = {
          required: `The field ${ctx.field} is required.`,
          min: `The field ${ctx.field} must be at least ${ctx.rule.params[0]} characters.`,
          max: `The field ${ctx.field} must be at most ${ctx.rule.params[0]} characters.`,
          alpha_spaces: `The field ${ctx.field} may only contain alphabetic characters and spaces.`,
          email: `The field ${ctx.field} must be a valid email.`,
          min_value: `The field ${ctx.field} must be at least ${ctx.rule.params[0]}.`,
          max_value: `The field ${ctx.field} must be at most ${ctx.rule.params[0]}.`,
          numeric: `The field ${ctx.field} must be a number.`,
          confirmed: `The field ${ctx.field} confirmation does not match.`,
          not_one_of: `The field ${ctx.field} is not allowed.`,
        }
        return messages[ctx.rule.name] || `The field ${ctx.field} is invalid.`
      },
    })
  },
}
