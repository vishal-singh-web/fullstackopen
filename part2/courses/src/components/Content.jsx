import Part from './Part'

const Content = ({parts}) => {

  return (
    <>
    {parts.map((x)=>
       <Part key={x.id} part={x} />
    )}
    </>
  )
}

export default Content