---
title: Markdown Delights in Doom Emacs
description: Review a Markdown note in Doom Emacs with key tables for links, headings and code. Search a folder with ripgrep, preview a match and jump to its source.
---

I wanted to put the cursor on the `6` in a Markdown link and jump to the
address at the bottom of my note. I tried `C-c C-o` and watched the cursor
stay exactly where it was. I had asked Emacs to open the address. The
command I wanted was one letter away.

It was `C-c C-d`. A few lines further down, I used the same command to
straighten out a table. That's a fair introduction to editing Markdown
in Doom. Where you put the cursor matters as much as which key you press.

## A note to practice on

Use `SPC f f` to open a new file called `review.md` in a directory of
your choice. Paste the following example in Insert mode and press `Esc`.
Try the table exercise before saving if you have a formatter that tidies
tables on save.

````markdown
# Searching my notes

## Search options

For the search options, see the [ripgrep guide][6].
I use ripgrep to find a phrase across several Markdown files.

- [ ] Check the guide link
- [ ] Review the command

## Commands

```bash
rg -n 'keyboard' -g '*.md' .
```

## Review log

| Item | Result |
| --- | --- |
| Guide | Checked |
| Search command | Pending |

[6]: https://github.com/BurntSushi/ripgrep/blob/master/GUIDE.md
````

I checked these keys on December 29, 2026, in Doom with Emacs 30.2,
Evil, markdown-mode 2.8-alpha and Vertico. The tables assume **Evil
normal mode** unless a step says otherwise. `SPC` means Space, `RET`
means Enter and `C-c C-d` means hold Ctrl while pressing c and then d.
An uppercase letter takes Shift. The keys marked **custom** are mine.

<figure class="image-wrapper">
  <a href="/assets/images/doom-markdown/01-reference-link.png">
    <img src="/assets/images/doom-markdown/01-reference-link.png"
         alt="Doom Emacs showing review.md with the ripgrep link, two unchecked tasks, a Bash command and a review table."
         width="1648" height="1050" decoding="async" />
  </a>
  <figcaption>The link on line 5 points to the address on line 24. Select any screenshot to see it at full size.</figcaption>
</figure>

### How to find a command you half remember

Press `SPC m` and wait for the menu. Add `i` and pause again. You've
narrowed the choices to things you can insert. Press `C-g` to back out.
This is how I'd learn the tables below, one prefix at a time.

<figure class="image-wrapper">
  <a href="/assets/images/doom-markdown/02-insert-menu.png">
    <img src="/assets/images/doom-markdown/02-insert-menu.png"
         alt="The which-key panel below the note lists Markdown insertion commands under SPC m i."
         width="1648" height="1050" loading="lazy" decoding="async" />
  </a>
  <figcaption>Look for lowercase <code>c</code> and uppercase <code>C</code> in the second column. One inserts inline code and the other creates a fenced block.</figcaption>
</figure>

| Keys | What to look for |
| --- | --- |
| `SPC m` | Commands for the current major mode, here Markdown |
| `SPC m i` | Insert a heading, link, table or other Markdown element |
| `SPC m t` | Toggle Markdown display options and checkboxes |
| `SPC t` | Editor toggles, including wrapping and the column guide |
| `SPC h k` then a key sequence | Read what that key does in this buffer without running it |
| `SPC h m` / `SPC h b b` | Read mode help or browse active bindings with Embark |

## A round trip on the number six

Put the cursor on the `6` just after “ripgrep guide”. Press `C-c C-d`
and check the address on the last line. Press it again on the definition
to get back. If several links share the definition, you get a choice of
places to return to.

My tutorial produced three choices for a link I thought I had used once.
The other two were examples of the syntax, one inside inline code and one
in an HTML comment. I had written a surprisingly good test for my own
instructions.

| Keys | What happens at the cursor |
| --- | --- |
| `C-c C-d` or `RET` | Jump between a reference and its definition, or a footnote marker and its text |
| `SPC m l` **custom** | Run the same command from the Markdown menu |
| `C-c C-o` | Follow the destination, opening the URL in a browser or visiting a linked file |
| `SPC m i l` or `C-c C-l` | Insert a link or edit the one under the cursor |
| `]l` / left bracket then `l` | Move to the next / previous link |
| `gf` | Ask Doom to find the file at point |
| `C-o` | Go back through recorded jumps. For the return trip above, repeat `C-c C-d` |

[Markdown Mode](https://jblevins.org/projects/markdown-mode/) calls the
context-sensitive command `markdown-do`. On ordinary text it can insert
a checkbox. If that happens, undo with `u` and aim for the six.

I wanted to see the jump command in the `SPC m` menu. This is the entire
addition to my Doom keybindings. The `:map` limits it to Markdown and
`:localleader` supplies the first two keys.

```elisp
(map! :after markdown-mode
      :map markdown-mode-map
      :localleader
      :desc "Jump between link and definition" "l" #'markdown-do)
```

With the link checked, move to the first task in the example and press
`SPC m t x`. The empty box should become a checked one.

## Reading a long note by its headings

Put the cursor on **Search options** and press `TAB`. The paragraph and
checklist fold away. Press `TAB` again to cycle visibility. For a longer
note, press `SPC s i`, type `Review log` and press Enter. That takes you
to the heading even if the same words appear throughout the prose.

<figure class="image-wrapper">
  <a href="/assets/images/doom-markdown/05-heading-navigation.png">
    <img src="/assets/images/doom-markdown/05-heading-navigation.png"
         alt="Consult Imenu lists Searching my notes and its three sections in the minibuffer."
         width="1648" height="1050" loading="lazy" decoding="async" />
  </a>
  <figcaption>After <code>SPC s i</code>, the last entry takes you straight to the review table.</figcaption>
</figure>

| Keys | Navigation |
| --- | --- |
| `SPC s i` / `SPC s I` | Pick a heading or symbol in this buffer / across matching buffers |
| `C-c C-n` / `C-c C-p` | Next / previous heading |
| `C-c C-f` / `C-c C-b` | Next / previous heading at the same level |
| `C-c C-u` | Parent heading |
| `TAB` / `S-TAB` on a heading | Cycle the current subtree / the whole outline |
| `SPC m i T` | Generate a table of contents in the document |

For a one-off jump I use `SPC s i`. Generating a table of contents edits
the file. The distinction matters when I'm reviewing somebody else's
work. It also gives me a way around a quirk in my installed version.
Following a link like `[Review log](#review-log)` with `C-c C-o` left my
cursor where it was in a same-file heading test.

## Editing prose and examples

In the second sentence under **Search options**, put the cursor at the
start of `ripgrep`. Press `v i w` to select the word, then `SPC m i c`.
You should see a backtick on either side of the word. The capital
`C` in the same menu creates a whole fenced block.

| Keys | Insert or edit |
| --- | --- |
| `SPC m i h` / `SPC m i 1` through `SPC m i 6` | Let the mode choose a heading level / choose it yourself |
| `SPC m i b` / `SPC m i e` / `SPC m i s` | Bold / italic / strikethrough |
| `SPC m i c` / `SPC m i C` | Inline code / fenced code block |
| `SPC m '` | Edit the code inside a fence in a separate buffer |
| `SPC m i q` / `SPC m i -` | Blockquote / horizontal rule |
| `SPC m i` then left bracket / `SPC m t x` | Insert a task checkbox / toggle the task on this line |
| `SPC m i f` / `SPC m i w` | Footnote / wiki link |
| `SPC m i k` / `SPC m i p` | HTML keyboard label / preformatted text |
| `C-c C-i` | Insert an image. On my setup `SPC m i i` inserts italics |
| `SPC m t i` / `SPC m t m` / `SPC m t l` | Toggle inline images / markup hiding / URL hiding |

Try `SPC m '` on the line beginning with `rg`. With `edit-indirect`
installed, the command opens the contents of the fence for editing.
Change `keyboard` to `ripgrep`, then use `C-c C-c` to put the change back
in the note. Use `C-c C-k` to discard the edit. The command stays inside
its original fence. Nothing runs in a shell.

### Completing a local link

My notes live in ordinary folders. When I'm linking to a neighbouring
file, I want to finish typing the path and keep the closing parenthesis.
In Insert mode, try typing `./` between the parentheses of `[Example]()`
in a directory with a few files. On my setup Company offers filenames.
I can also start with `../` to look one directory up.

??? tip "My Company setup for Markdown paths"

    This is a custom addition for Doom's Company module. The hook teaches
    the file backend to recognise paths after a backtick or a link's opening
    parenthesis. The wrapper keeps the closing delimiter out of the text
    Company replaces. I use this in a file loaded by `config.el`.

    ```elisp
    (add-hook! 'markdown-mode-hook
      (require 'company-files)
      (setq-local company-files--regexps (copy-sequence company-files--regexps))
      (add-to-list 'company-files--regexps
                   "\\(?:`\\|](\\)\\(\\(?:\\.\\{1,2\\}/\\|~/\\|/\\)[^`) \t\n]*\\)"))

    (defun user/company-markdown-files (command &optional arg &rest rest)
      "Use Company file completion without consuming Markdown delimiters."
      (let ((result (apply #'company-files command arg rest)))
        (if (and (eq command 'prefix) (consp result) (stringp (cadr result)))
            (list (car result) (string-trim-right (cadr result) "[`)]"))
          result)))

    (after! company
      (set-company-backend! '(markdown-mode gfm-mode)
        'user/company-markdown-files
        'company-files
        '(company-capf :with company-yasnippet)
        '(:separate company-dabbrev company-ispell)))
    ```

    If you already configure Markdown backends, merge the wrapper into
    your list. The last form sets the backend order for both Markdown
    and GitHub Flavored Markdown.

## A table you can edit without counting spaces

Jump to **Review log** with `SPC s i` and put the cursor on `Pending`.
Press `C-c C-d`. Watch the pipes line up. Now press `S-TAB` to move
back to the item name and `TAB` to return to the result. Change
`Pending` to `Checked against the guide` and align the table again.
The entire column grows to fit the longer entry. Here's what the source
looks like after the second pass.

```markdown
| Item           | Result                    |
|----------------|---------------------------|
| Guide          | Checked                   |
| Search command | Checked against the guide |
```

| Keys in a table | Effect |
| --- | --- |
| `SPC m i t` | Insert a new table |
| `TAB` / `S-TAB` | Next / previous cell. Moving past the last cell can add a row |
| `C-c C-d` in a plain cell | Align the table in the source file |
| `C-c S-<down>` / `C-c S-<up>` | Insert / delete a row |
| `C-c S-<right>` / `C-c S-<left>` | Insert / delete a column |

For the arrow commands, press Ctrl+c, release it, then hold Shift and
press the arrow. Try adding a row for **Browser preview** and a column
for **Reviewer**. If your cell contains a link, move onto plain text
before aligning. The link can take priority.

## From a word in one note to a line in another

Save `review.md` with `C-x C-s`. Press `SPC s s` and type `ripgrep`.
You can see the sentence, the link and its definition together. That's
often enough to spot a stale reference. It also works on edits I haven't
saved yet. When I want to know where else I've cited the guide, I let
[ripgrep][rg-guide]
search the files on disk.

| Keys | Where I look |
| --- | --- |
| `SPC s s` | Lines in this buffer, or within a multiline selection |
| `SPC s d` | Files below the current directory |
| `SPC s D` | Files below a directory I choose |
| `SPC /` | The current project |
| `SPC f f` or `SPC .` | A file by name |
| `SPC f r` / `SPC b b` | Recent files / buffers in the current workspace |
| `SPC f d` | A directory to open in Dired, Emacs's file manager |

I keep notes in topic folders. Lowercase `d` from inside a tutorial
folder misses its siblings. Uppercase `D` lets me pick the directory
that contains all of them. One shortcut you might see in other guides
is `SPC s p`. I've bound that to the previous spelling mistake with Jinx,
so I use `SPC /` for project searches.

### The same search in the terminal and in Doom

Suppose I remember the guide's filename but I've forgotten which note
contains the URL. I can start in a terminal in the folder containing
`review.md`. To see the exclusion at work, save a second file called
`archive/old.md` there with the sentence `An old note about ripgrep.`

```bash
rg -n 'ripgrep' -g '*.md' -g '!archive/**' .
```

`-n` prints line numbers. The first `-g` limits the search to Markdown
files and the second skips the archive. The dot starts the search here.
On the original practice file I get three lines, including the definition
I want. If you already changed the Bash example to search for `ripgrep`,
you'll see that line too.

In Doom, press `SPC s d` from `review.md`. As you type, Consult runs
`rg` in the background and Vertico shows the matches in the minibuffer.
Each result already knows its file and line number. Here's how I narrow
the list while it's open.

| Complete minibuffer input | What changes |
| --- | --- |
| `#ripgrep -g *.md` | Find mentions in both notes. |
| `#ripgrep -g *.md -g !archive/**` | Drop the old note from the search. |
| `#ripgrep -g *.md -g !archive/**#GUIDE.md` | Keep only matches containing the guide's filename. |

<figure class="image-wrapper">
  <a href="/assets/images/doom-markdown/03-ripgrep-results.png">
    <img src="/assets/images/doom-markdown/03-ripgrep-results.png"
         alt="Vertico groups four ripgrep matches by file, one in archive/old.md and three in review.md."
         width="1648" height="1050" loading="lazy" decoding="async" />
  </a>
  <figcaption>The first query still includes the archive. The numbers before each match are line numbers in that file.</figcaption>
</figure>

That second `#` is the part I find most useful. The text between the
two separators goes to ripgrep. Consult filters the returned candidates
with the text after the second separator. I can erase `GUIDE.md` and
try a different filter without asking ripgrep to scan the directory again.

1. Press `C-SPC` on the remaining match. You should see the definition
   beginning with `[6]:` in context.
2. Press `RET` to visit that line, or `C-g` if the preview answered your
   question.
3. If you visited the definition, press `C-c C-d` there. You're back at
   the sentence that cites the guide. Now you can judge whether the link
   belongs in that sentence.

<figure class="image-wrapper" id="ripgrep-walkthrough">
  <search-walkthrough data-src="/assets/images/doom-markdown/ripgrep-walkthrough.png">
  <a href="/assets/images/doom-markdown/04-minibuffer-preview.png">
    <img src="/assets/images/doom-markdown/04-minibuffer-preview.png"
         alt="One match remains in the minibuffer and the editor highlights the guide URL on line 24."
         width="1648" height="1050" loading="lazy" decoding="async" />
  </a>
  <br>
  <button type="button" class="md-button" hidden>Play walkthrough</button>
  <button type="button" class="md-button" hidden>Show still</button>
  </search-walkthrough>
  <figcaption>With <code>C-SPC</code> I can read the definition while the search stays open.</figcaption>
</figure>
<script type="module" src="/javascripts/search-walkthrough.js"></script>

Watch the match count fall from four to three to one, then follow the
cursor from the definition on line 24 back to the sentence on line 5.
Open the 14-second walkthrough at full size as an
[animated PNG](/assets/images/doom-markdown/ripgrep-walkthrough.png)
or [GIF](/assets/images/doom-markdown/ripgrep-walkthrough.gif).

I like this combination when reviewing a draft. I can start with a
filename, read the sentence that uses it and correct the link with
`SPC m i l`, all from the keyboard.

### A heading search across folders

Press `SPC s D` and choose the parent folder of your notes. Suppose
you want every second-level heading that starts with “Review”. Replace
the initial `#` in the minibuffer with `%` and enter this query.

```text
%^##\s+Review -g *.md
```

Using `%` as the separator leaves the two hash signs available for the
heading. The caret anchors the match to the start of the line and
`\s+` matches the space after the hashes. Try it on **Review log**.

!!! tip "When a search comes up empty"

    Check the directory first and save any edits you expect ripgrep to
    find. In my version of Consult, `-g` goes directly after the query.
    Adding `--` before it made the glob part of the search text. If Doom
    can't start ripgrep, try `M-: (executable-find "rg") RET` to see
    which executable Emacs can find.

## What changes on disk

There's a useful difference between aligning a table and giving it
more room on screen. Try these keys while looking at the same row.

| Keys | What changes |
| --- | --- |
| `SPC t w` | Toggle soft wrapping in this buffer with Doom's word-wrap module |
| `SPC t C` **custom** | Show or hide the vertical guide in this buffer |
| `SPC t c` | Toggle the global fill-column indicator mode |
| `SPC c f` | Format the selection or buffer with the configured formatter |
| `SPC m p` | Render the buffer for a browser preview |
| `SPC m o` | Run `markdown-open`. My **custom** handler opens rendered HTML in the desktop browser |
| `SPC m e` | Export an HTML file, normally beside the Markdown file |

The first three leave the text alone. Formatting can change indentation
and table spacing. Export creates a file, so I check the destination
before using it in a repository.

I use Prettier for Markdown with Doom's `(format +onsave)` module.
My HTML preview uses `marked`. If either step fails, try
`M-: (executable-find "prettier") RET` or
`M-: (executable-find "marked") RET`. A result of `nil` means Emacs
can't find that executable. For this blog I also build the page in
Zensical. A generic Markdown preview can't tell me how the expandable
Company example above will look on the site.

??? tip "My Prettier and browser settings on Linux"

    These are the relevant forms from my Doom configuration. The first
    selects Prettier through Apheleia. The second asks the desktop to
    open the HTML document produced by Doom's Markdown compiler.

    ```elisp
    (use-package! apheleia
      :defer t
      :config
      (setf (alist-get 'prettier-markdown apheleia-formatters)
            '("prettier" "--parser" "markdown"))
      (setf (alist-get 'markdown-mode apheleia-mode-alist) 'prettier-markdown)
      (setf (alist-get 'gfm-mode apheleia-mode-alist) 'prettier-markdown))

    (after! markdown-mode
      (setq! markdown-open-command
            (lambda ()
              (interactive)
              (let ((browse-url-browser-function 'browse-url-xdg-open))
                (browse-url-of-buffer
                 (markdown-standalone (generate-new-buffer-name "*marked*")))))))
    ```

### Why I let tables cross column 90

I originally set soft wrapping at 90 columns. That gave the spaces
between the pipes as much say in line breaks as the words in a sentence.
Then I opened the tutorial and found “Markdown in Doom Emacs” spread
over two lines. A right margin of 213 columns had left just 26 for text.
Toggling wrapping twice fixed the display. I never established why the
margin was so large.

I kept 90 as a guide and let the window decide where to wrap. Here's
the hook from my `sections/ui.el`. It can go in Doom's `config.el`
with `word-wrap` enabled under `:editor` and `markdown` under `:lang`.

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

## A second pass through the note

Go back to **Search options** with `SPC s i`. Check the first reference
with `C-c C-d`, come back with the same keys and follow the link with
`C-c C-o`. Once you've checked the command against the guide, mark the
second task complete with `SPC m t x` and preview the page with `SPC m p`.

If you want to reproduce the odd return trip that started this, add
`<!-- [another copy][6] -->` on a line of its own. My version counts the
comment as a second use. Try `C-c C-d` on the definition again and see
which destinations your version offers.

## Sources and further reading

- [Markdown Mode for Emacs](https://jblevins.org/projects/markdown-mode/)
  covers reference links, movement, tables and context-sensitive commands.
- [Doom's Markdown module](https://docs.doomemacs.org/latest/modules/lang/markdown/)
  describes the editing and rendering tools behind the Markdown menu.
- [The ripgrep user guide][rg-guide] explains how to select files with globs
  and how ignore rules affect a directory search.
- [Consult's asynchronous search examples](https://github.com/minad/consult#asynchronous-search)
  show how to split a query between the external search and the local filter.
- [Doom's Vertico module](https://docs.doomemacs.org/latest/modules/completion/vertico/)
  explains how the completion interface fits into project search.
- [Doom's word-wrap module](https://docs.doomemacs.org/latest/modules/editor/word-wrap/)
  covers wrapping at the window edge and at the fill column.
- [The Emacs Lisp evaluation commands](https://github.com/emacs-mirror/emacs/blob/emacs-30.2/doc/emacs/building.texi#L1724-L1738)
  cover trying a configuration change in a running editor.

[rg-guide]: https://github.com/BurntSushi/ripgrep/blob/master/GUIDE.md

_Checked on December 29, 2026 with Emacs 30.2 and markdown-mode 2.8-alpha.
Doom found ripgrep 16.0.0 while the test shell found 15.1.0. Both returned
the same three matches for the archive exclusion example. Use `SPC h k`
to check a binding in your setup._
