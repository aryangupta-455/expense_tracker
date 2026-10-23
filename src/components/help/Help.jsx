export default function Help() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h3 className="text-center mb-4">Help & Support</h3>

              <div className="mb-4">
                <h5 className="text-dark fw-bold">How do I add a new transaction?</h5>
                <p className="text-muted">
                  Navigate to the Add Transaction form, enter the required details such as transaction type, amount, and description, then click the submit button to save your transaction.
                </p>
              </div>

              <div className="mb-4">
                <h5 className="text-dark fw-bold">Why am I seeing an error message?</h5>
                <p className="text-muted">
                  Make sure all required fields are filled in correctly. If any required information is missing or invalid, an error message may appear to help you fix the issue.
                </p>
              </div>

              <div>
                <h5 className="text-dark fw-bold">Need further assistance?</h5>
                <p className="text-muted mb-0">
                  If you experience any issues while managing your expenses or transactions, please contact your system administrator for assistance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
