import { generateClasses } from '@formkit/themes'

const config = {
  config: {
    classes: generateClasses({
      global: {
        label: 'block mb-1 font-bold text-lg',
        message: ' text-red-500',
        wrapper: 'space-y-2 mb-4',
        input:
          'w-full p-3 border border-gray-300 rounded text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
      },
      text: {
        message: '$reset', //no le aplica el mensaje de error a los campos de texto
      },
      file: {
        noFiles: 'block my-2',
        fileItem: 'hidden',
      },
      select: {},
      number: {},
      submit: {
        input:
          '$reset bg-green-400 hover:bg-green-500  w-full font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline uppercase  disabled:opacity-50 disabled:cursor-not-allowed',
      },
    }),
  },
}

export default config
