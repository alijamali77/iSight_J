
export default function CustomTable({isLoading , children , minWidth = '700px'}) {
  return (
    <div className={`overflow-x-auto ${isLoading ? 'loading table-loading' : ''}`}>
      <table 
        style={{ width: `max(${minWidth} , 100%)`, position:'relative', }}
        className="border-spacing-0"
      >
       {children}
      </table>
    </div>
  );
}
