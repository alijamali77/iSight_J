export default  function Th({width , className , children}) {
  return (
    <th width={width} className={`py-4 border-b border-gray text-base font-medium ${className ?? ''}`}>
    {children}
</th>
  )
}
