import { ARRAY, JSONB } from 'sequelize'

export const up = ({ context: queryInterface }) => {
  return queryInterface.removeColumn('users', 'temp_access')
}

export const down = ({ context: queryInterface }) => {
  return queryInterface.addColumn('users', 'temp_access', {
    type: ARRAY(JSONB),
    defaultValue: [],
  })
}
