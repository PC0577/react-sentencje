import { useState } from 'react';

function Formularz() {
    const [tekst, setTekst] = useState('');

    function wyslij(event) {
        event.preventDefault();
        onDodaj(tekst);
        setTekst('');
    }

    return (
        <form>
            <input
                value={tekst}
                onChange={(event) => setTekst(event.target.value)}
                placeholder="Nowa sentencja"
            />
            <button type="submit">Dodaj</button>
            <p>Liczba znaków: {tekst.length}</p>
        </form>
    );
}

export default Formularz;