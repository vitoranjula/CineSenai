import { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { formatarData, formatarHora, formatarPreco } from '../../utils/formatar';
import './Admin.css';

export const AdminReservas = () => {
  const [reservas, setReservas] = useState([]);
  const [busca, setBusca] = useState('');

  const carregarReservas = async () => {
    try {
      setReservas(await api.admin.listarReservas());
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    carregarReservas();
  }, []);

  const filtradas = reservas.filter((reserva) =>
    reserva.sessao.filme.titulo.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="container">
      <div className="page-header">
        <h2 className="page-title">Todas as Reservas</h2>
        <input type="text" className="form-control" placeholder="Pesquisar por filme..." style={{ maxWidth: '280px' }}
          value={busca} onChange={(e) => setBusca(e.target.value)} />
      </div>

      <div className="glass admin-table-card">
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Filme</th>
                <th>Sala</th>
                <th>Sessão</th>
                <th>Poltronas</th>
                <th>Valor</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtradas.map((reserva) => (
                <tr key={reserva.id}>
                  <td className="table-cell-bold">{reserva.sessao.filme.titulo}</td>
                  <td>{reserva.sessao.sala.nome}</td>
                  <td>{formatarData(reserva.sessao.inicio)} às {formatarHora(reserva.sessao.inicio)}</td>
                  <td>{reserva.assentos.map((a) => a.fileira + a.numero).join(', ')}</td>
                  <td>{formatarPreco(reserva.assentos.length * reserva.sessao.preco)}</td>
                  <td>
                    <span className={reserva.status === 'ATIVA' ? 'badge badge-success' : 'badge badge-warning'}>
                      {reserva.status === 'ATIVA' ? 'Ativa' : 'Cancelada'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminReservas;