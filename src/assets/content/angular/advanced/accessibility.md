# Accessible Interactions

**Outcome:** Make a common interaction usable with keyboard and screen reader.

Prefer semantic HTML before adding ARIA. A real `<button>` already supports focus and keyboard activation. A clickable `<div>` needs extra work and is easier to get wrong. Label inputs, keep focus visible, and ensure error text explains how to recover.

For a dialog or mobile navigation drawer, plan what receives focus when it opens and where focus returns when it closes. Test at narrow widths and with keyboard-only navigation. Color alone should not communicate completion or failure.

## Try it

Navigate from the page header to a course card using only Tab and Enter. Check that the focus indicator is visible and the card has a meaningful accessible name. Then zoom the page and check that controls remain reachable.

**Remember:** Accessible behavior is part of the interaction design, not a final visual polish step.

Source: [Angular accessibility guide](https://angular.dev/best-practices/a11y).
## Apply it

Build or inspect a smallest complete example of **Accessible Interactions**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Accessible Interactions** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
