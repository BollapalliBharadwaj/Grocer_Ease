
export default function FAQ(){
  const Row = ({q,a}:{q:string;a:string}) => (<details className="card p-4"><summary className="font-medium">{q}</summary><p className="mt-2 opacity-80">{a}</p></details>)
  return (
    <div className="max-w-2xl px-6 md:px-12 space-y-4">
      <h1 className="text-2xl font-semibold">FAQ</h1>
      <Row q="Do you deliver same day?" a="Yes, most orders placed before 6 PM qualify for same-day delivery." />
      <Row q="What is the delivery window?" a="Standard windows are 7–9 AM, 6–9 PM. Choose on Checkout." />
      <Row q="Is COD available?" a="This is a demo UI. Payments are simulated; no real charges." />
      <Row q="How do coupons work?" a="Apply at Checkout. Each coupon has a minimum cart value and is case-insensitive." />
      <Row q="Can I reorder quickly?" a="Yes — open My Orders and click Reorder." />
      <Row q="Are products fresh?" a="We handpick daily and maintain a cold chain for perishables." />
      <Row q="How do I change address?" a="Edit your address during Checkout before placing the order." />
      <Row q="How are prices decided?" a="We benchmark against local markets and offer fair pricing with periodic promotions." />
    </div>
  )
}
