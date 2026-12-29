---
title: Markdown Delights in Doom Emacs
description: A reference link sent me looking for one shortcut in Doom Emacs. I ended up changing how I review Markdown and what I think of Emacs Lisp.
---

I wanted to put the cursor on the `6` in a Markdown link and jump to the
address at the bottom of my note. I tried `C-c C-o` and watched the cursor
stay exactly where it was. I had asked Emacs to open the address. The
command I wanted was one letter away.

## A round trip on the number six

I was editing my own tutorial on Markdown. It contained a link to the
ripgrep guide, and I wanted to check which URL I had given it. Opening
the guide in a browser would tell me where I ended up. I wanted to see
what I had typed.

Here's a small version of the problem. Copy the contents of this block
into a new Markdown buffer.

```markdown
For the search options, see the [ripgrep guide][6].

A few paragraphs later, I still want to know what that six means.

[6]: https://github.com/BurntSushi/ripgrep/blob/master/GUIDE.md
```

Put the cursor on the first `6`. Press `C-c C-d`, then press it again.
On the first trip you land on the definition. On the way back you land
on the link. If several links use the same definition, you get a choice
of places to return to.

My tutorial managed to produce three choices for a link I thought I had
used once. The other two were examples of the syntax, one inside inline
code and one in an HTML comment. I had written a surprisingly good test
for my own instructions.

[Markdown Mode](https://jblevins.org/projects/markdown-mode/) calls the
command `markdown-do`. In my Doom setup, Enter already ran it in Evil
normal mode. That name makes more sense once you try it in a table,
where it aligns the cells. On ordinary text it can insert a checkbox.
I aim for the six.

I wanted the command to show up alongside the other Markdown commands
when I pressed Space, then `m`. I added this to the file where I keep
my Doom keybindings.

```elisp
(map! :after markdown-mode
      :map markdown-mode-map
      :localleader
      :desc "Jump between link and definition" "l" #'markdown-do)
```

Now I use `SPC m l` to inspect the definition, `SPC m i l` to edit the
link and `C-c C-o` when I finally want to read the guide. The last two
were already there. I added the one I kept looking for.

## The table that changed my mind about wrapping

My quick reference has a column for the thing I want to do and another
for the keys. I like reading prose at about 90 characters a line. I had
given the table the same allowance, right down to the spaces used to
line up the pipes.

Then I opened the tutorial and found the words “Markdown in Doom Emacs”
spread over two lines. Most of the screen was empty.

The live window reported a width of 240 columns. Its right margin took
up 213 of them, leaving a text area of 26. The fill column was still
90. Toggling wrapping off and on fixed the display. I never established
why the margin was so large.

Even with the margin behaving itself, I wanted the extra space for the
table. What I liked about 90 was knowing when a sentence was getting
wide. A faint line could tell me that.

This is the hook I kept. It uses Doom's `word-wrap` module under
`:editor` and `markdown` under `:lang`. I keep it in `sections/ui.el`,
which my `config.el` loads. It can also go directly in a Doom `config.el`.

```elisp
(add-hook! 'markdown-mode-hook
  (setq-local fill-column 90
              +word-wrap-fill-style nil)
  (auto-fill-mode -1)
  (unless (bound-and-true-p +word-wrap-mode)
    (+word-wrap-mode 1))
  (face-remap-add-relative 'fill-column-indicator 'line-number)
  (display-fill-column-indicator-mode 1))
```

With the fill style set to `nil`, long lines wrap at the window edge.
Turning off Auto Fill keeps typing from inserting newlines at column 90.
The ruler takes its color from the line numbers. I can see a sentence
cross it and decide whether the sentence needs work. A table can go
straight through.

## The part that surprised me about Elisp

I thought Elisp was dead. Then I caught myself asking for a keyboard
shortcut to turn off a ruler I had only just asked for.

Doom already had `SPC t c` for the global indicator. Uppercase `C` was
free, so I used it for the current buffer.

```elisp
(map! :leader :desc "Fill column indicator (current buffer)"
      "t C" #'display-fill-column-indicator-mode)
```

With that expression evaluated in the running editor, I could keep the
tutorial open, press `SPC t C` and watch the line disappear. The table
stayed put. Another press brought the line back. Wrapping still had its
own switch, `SPC t w`.

I was surprised by how quick the editor felt. My Emacs 30.2 build can
[compile Lisp to machine code](https://github.com/emacs-mirror/emacs/blob/emacs-30.2/doc/emacs/building.texi#L1570-L1575).
I didn't time the commands, so I can't tell you how much credit the
compiler deserves. What sold me on Elisp was how little time I spent
away from the paragraph I was editing.

You can try the same change without restarting Doom. Check `SPC t C`
with `SPC h k` first. If it's free, paste the last snippet into an Emacs
Lisp buffer, select just that expression and run
[`M-x eval-region`](https://github.com/emacs-mirror/emacs/blob/emacs-30.2/doc/emacs/building.texi#L1732-L1738).
Switch back to your Markdown buffer and try the key. To keep it across
restarts, save the binding in your Doom configuration.

There's one detail I'd like to compare across versions. In the example at
the top, put a second copy of the link inside an HTML comment. On
December 29, 2026, my copy of markdown-mode 2.8-alpha counted both
occurrences. When you press `C-c C-d` on the definition, does your
version offer to send you into the comment too?
