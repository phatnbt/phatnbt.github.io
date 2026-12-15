import { useState } from 'react'
import { ArrowRight, Cpu } from 'lucide-react'
import type { Locale } from '../data/profile'

const inputNames = ['A', 'B', 'Cin'] as const
const truthTable = [0, 1].flatMap((a) =>
  [0, 1].flatMap((b) =>
    [0, 1].map((cin) => {
      const total = a + b + cin
      return { inputs: [a, b, cin], sum: total % 2, carry: Number(total >= 2) }
    }),
  ),
)

export function LogicLab({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState(0)
  const { inputs, sum, carry } = truthTable[selected]
  const en = locale === 'en'

  return (
    <section
      id="logic"
      className="minimal-wrap minimal-section logic-section"
      aria-labelledby="logic-heading"
    >
      <div className="logic-heading">
        <h2 id="logic-heading">{en ? '1-bit full adder' : 'Mạch cộng toàn phần 1 bit'}</h2>
        <p>
          {en
            ? 'Toggle A, B and the carry-in (Cin) to see the sum (S) and carry-out (Cout) change.'
            : 'Đổi trạng thái A, B và bit nhớ vào (Cin) để quan sát bit tổng (S) và bit nhớ ra (Cout).'}
        </p>
      </div>
      <div className="logic-demo">
        <div className="logic-panel">
          <div className="logic-circuit">
            <div className="logic-inputs" role="group" aria-label={en ? 'Inputs' : 'Đầu vào'}>
              {inputNames.map((name, index) => (
                <button
                  type="button"
                  key={name}
                  className="logic-pin"
                  aria-pressed={inputs[index] === 1}
                  onClick={() => setSelected((value) => value ^ (4 >> index))}
                >
                  {name} <span aria-hidden="true">{inputs[index]}</span>
                </button>
              ))}
            </div>
            <div className="logic-chip" aria-hidden="true">
              <Cpu size={24} strokeWidth={1.5} />
              <span>Adder</span>
            </div>
            <div className="logic-outputs" aria-live="polite" aria-atomic="true">
              <output className="logic-pin" data-on={sum === 1}>
                S <span>{sum}</span>
              </output>
              <output className="logic-pin" data-on={carry === 1}>
                Cout <span>{carry}</span>
              </output>
            </div>
          </div>
          <div className="logic-equation">
            <span>
              {inputs.join(' + ')} <ArrowRight size={14} aria-hidden="true" />{' '}
              {(carry * 2 + sum).toString(2).padStart(2, '0')}₂
            </span>
            <span>{en ? 'Browser simulation' : 'Mô phỏng trên trình duyệt'}</span>
          </div>
        </div>
        <details className="logic-table-panel" open>
          <summary>{en ? 'Truth table' : 'Bảng chân trị'}</summary>
          <table>
            <thead>
              <tr>
                {[...inputNames, 'S', 'Cout'].map((name) => (
                  <th scope="col" key={name}>
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {truthTable.map(({ inputs, sum, carry }, index) => (
                <tr key={index} className={index === selected ? 'logic-selected' : undefined}>
                  {[...inputs, sum, carry].map((value, column) => (
                    <td key={column}>{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </div>
    </section>
  )
}
