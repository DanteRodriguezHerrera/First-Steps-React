import { describe, expect, test } from "vitest";
import { render, screen } from '@testing-library/react'

import { MyAwesomeApp } from "./MyAwesomeApp";

describe('MyAwesomeApp', () => {

    test('should render firstName and lastName', () => {

        // console.log(document.body)

        const { container } = render(<MyAwesomeApp />)

        // console.log(container.innerHTML);

        const h1 = container.querySelector('h1');
        const h3 = container.querySelector('h3');

        expect(h1?.innerHTML).toContain('Dante');
        expect(h3?.innerHTML).toContain('Rodriguez');
    })

    test('should render firstName and lastName - screen', () => {

        render(<MyAwesomeApp />)
        // console.log(document.body)

        // console.log(container.innerHTML);
        screen.debug();

        const h1 = screen.getByTestId('first-name-title');

        expect(h1.innerHTML).toContain('Dante')
    });

    test('should match snapshot', () => {
        const { container } = render(<MyAwesomeApp />)
        expect(container).toMatchSnapshot()
    })

    test('should match snapshot', () => {
        render(<MyAwesomeApp />)
        expect(screen.getByTestId('div-app')).toMatchSnapshot()
    })
})