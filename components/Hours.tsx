const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Hours({ hours }: { hours: string[] }) {
  return (
    <table className="hours">
      <tbody>
        {DAYS.map((d, i) => (
          <tr key={d}>
            <td>{d}</td>
            <td>{hours[i]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
