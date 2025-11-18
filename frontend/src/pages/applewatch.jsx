import ProductCategoryAdmin from "../component/Admin_cmp/ProductCategoryAdmin";

export default function AppleWatchPage(){
  return <ProductCategoryAdmin categoryMatches={["apple watch","watch","applewatch"]} title="Apple Watch" />;
}
