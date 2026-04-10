import React from 'react'

const SelectContext = React.createContext({
  status: 'All',
  setStatus: () => {},
  toggleTask: () => {},
  select: 'All',
  selectedTask: 'All',
})

export default SelectContext
