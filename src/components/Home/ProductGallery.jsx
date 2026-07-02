const ProductGallery = () => {
  return (
    <div className="grid grid-cols-1 md:col-span-2 md:grid-cols-3 gap-4">
      <div className="bg-amber-600 p-4 rounded-md min-h-[220px] flex items-center justify-center md:col-span-1">
        inside 1
      </div>
      <div className="bg-amber-200 p-4 rounded-md min-h-[220px] flex items-center justify-center md:col-span-2">
        inside 2
      </div>
    </div>
  )
}

export default ProductGallery