/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Angelica
 * Created on: Mar 2026
 * This program Makes led go clockwise and counterclockwise
*/

let sprite: game.LedSprite = null
let loopCounter = 0

// setup
basic.showIcon(IconNames.Happy)
basic.pause(500)
basic.clearScreen()

// press "A" button
input.onButtonPressed(Button.A, function () {
    // setup
    basic.clearScreen()

    // Left to Right
    loopCounter = 0
    sprite = game.createSprite(0, 0)
    while (loopCounter <= 5) {
        basic.pause(500)
        sprite.set(LedSpriteProperty.X, loopCounter)
        loopCounter = loopCounter + 1
    }

    // Down
    loopCounter = 0
    while (loopCounter <= 5) {
        basic.pause(500)
        sprite.set(LedSpriteProperty.Y, loopCounter)
        loopCounter = loopCounter + 1
    }

    // left
    loopCounter = 4
    while (loopCounter >= -1) {
        basic.pause(500)
        sprite.set(LedSpriteProperty.X, loopCounter)
        loopCounter = loopCounter - 1
    }


    // up
    loopCounter = 4
    while (loopCounter >= -1) {
        basic.pause(500)
        sprite.set(LedSpriteProperty.Y, loopCounter)
        loopCounter = loopCounter - 1
    }

})

// press "B" button
input.onButtonPressed(Button.B, function () {
    basic.clearScreen()
     sprite = game.createSprite(4, 0)

    // right to left
    loopCounter = 4
    while (loopCounter >= -1) {
        basic.pause(500)
        sprite.set(LedSpriteProperty.X, loopCounter)
        loopCounter = loopCounter - 1
    }

    // down
    loopCounter = 0
    while (loopCounter <= 5) {
        basic.pause(500)
        sprite.set(LedSpriteProperty.Y, loopCounter)
        loopCounter = loopCounter + 1
    }

    // left to right
    loopCounter = 0
    while (loopCounter <= 5) {
        basic.pause(500)
        sprite.set(LedSpriteProperty.X, loopCounter)
        loopCounter = loopCounter + 1
    }


    // up
    loopCounter = 4
    while (loopCounter >= -1) {
        basic.pause(500)
        sprite.set(LedSpriteProperty.Y, loopCounter)
        loopCounter = loopCounter - 1
    }

})
