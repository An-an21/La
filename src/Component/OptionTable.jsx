import React from 'react'
import Table from 'react-bootstrap/Table';

const OptionTable = ({data}) => {
  return (
      <div>
      <Table responsive= "sm">
      <thead>
        <tr>
          <th>option_id</th>
          <th>question_id</th>
          <th>option_text</th>
        </tr>
      </thead>
      <tbody>
        {data.map((key, option) =>{
          <tr key={key}>
           <td>{key + 1}</td>
           <td>{option.option_id}</td>
           <td>{option.question_id}</td>
           <td>{option.option_text}</td>
         
         </tr>
        })}
      </tbody>
    </Table>
    </div>
  )
}

export default OptionTable