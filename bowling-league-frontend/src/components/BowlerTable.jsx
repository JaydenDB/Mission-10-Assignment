import './BowlerTable.css'

function BowlerTable({ bowlers }) {
  // Combines first name, middle initial, and last name into a single string
  const formatName = (bowler) => {
    const parts = [
      bowler.BowlerFirstName,
      bowler.BowlerMiddleInit,
      bowler.BowlerLastName
    ].filter(Boolean)
    return parts.join(' ') || 'N/A'
  }

  return (
    <div className="bowler-table-container">
      <table className="bowler-table">
        <thead>
          <tr>
            <th>Bowler Name</th>
            <th>Team Name</th>
            <th>Address</th>
            <th>City</th>
            <th>State</th>
            <th>Zip</th>
            <th>Phone Number</th>
          </tr>
        </thead>
        <tbody>
          {bowlers.length === 0 ? (
            <tr>
              <td colSpan="7" className="no-data">No bowlers found</td>
            </tr>
          ) : (
            bowlers.map((bowler) => (
              <tr key={bowler.BowlerID}>
                <td>{formatName(bowler)}</td>
                <td>{bowler.TeamName || 'N/A'}</td>
                <td>{bowler.BowlerAddress || 'N/A'}</td>
                <td>{bowler.BowlerCity || 'N/A'}</td>
                <td>{bowler.BowlerState || 'N/A'}</td>
                <td>{bowler.BowlerZip || 'N/A'}</td>
                <td>{bowler.BowlerPhoneNumber || 'N/A'}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default BowlerTable
