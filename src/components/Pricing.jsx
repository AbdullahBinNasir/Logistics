import { PLAN_COMPARISON_ROWS, PRICING_ROWS } from '../data/siteContent';

function PricingTable({ headers, rows }) {
  return (
    <div className="table-responsive mb-5">
      <table className="table table-bordered table-striped text-center">
        <thead className="table-dark">
          <tr>
            {headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell) => (
                <td key={cell}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="pricing-area pt-100 pb-70">
      <div className="container">
        <div className="section-title">
          <span>Plans &amp; Pricing</span>
          <h2>Flexible Dispatch Plans for Every Carrier</h2>
          <p>Choose the plan that fits your fleet and business goals.</p>
        </div>

        <PricingTable
          headers={['Trucks', 'Deluxe Plan', 'Elite Growth Plan']}
          rows={PRICING_ROWS}
        />

        <div className="table-responsive">
          <table className="table table-bordered table-striped text-center">
            <thead className="table-dark">
              <tr>
                <th>Difference</th>
                <th>Deluxe Plan</th>
                <th>Elite Growth Plan</th>
              </tr>
            </thead>
            <tbody>
              {PLAN_COMPARISON_ROWS.map((row) => (
                <tr key={row[0]}>
                  <td>{row[0]}</td>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
