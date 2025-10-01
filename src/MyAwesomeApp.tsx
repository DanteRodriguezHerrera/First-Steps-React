import type { CSSProperties } from "react";

const name = 'Dante';
const lastName = 'Rodriguez';

const favoriteGames = ['Elden Ring', 'Smash', 'Metal Gear'];
const isActive = false;

const address = {
    zipCode: '1234',
    country: 'Mexico'
}

const myStyles: CSSProperties = {
    backgroundColor: '#fafafa',
    borderRadius: 20,
    padding: 10,
    marginTop: 30
}

export function MyAwesomeApp() {
    return (
        <div data-testid='div-app'>
            <h1 data-testid="first-name-title"> {name} </h1>
            <h3> {lastName} </h3>

            <p className='mi-clase-favorita'>{favoriteGames.join(', ')}</p>
            <p>{2 + 2}</p>

            <h1>{isActive ? 'Activo' : 'No activo'}</h1>

            <p
                style={myStyles}>
                {JSON.stringify(address)}
            </p>
        </div>
    )
}