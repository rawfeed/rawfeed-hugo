---
title: Codeblocks - Demonstration in the post
description: This post demonstrates post codeblock
author: William Canin
date: 2025-09-25T10:36:34-03:00
update_date: 2025-09-28T07:16:01-03:00
comments: true
categories:
  - codeblocks
tags:
  - example
  - codeblocks
  - ruby
  - html
  - rust
  - raw
toc:
  enable: true
rawfeed_layout: blog/post
---

> Note: This post create with command: `npm run rawfeed -- create:draft`
> And then using the: `npm run rawfeed -- post:draft`

# Block codes

An article with various blocks of highlighted code snippets.

## HTML code using crasis ` ` `

```html
<html>
  <head> </head>
  <body>
    <p>Hello, World!</p>
  </body>
</html>
```

## JavaScript code using crase ` ` `

```javascript
import { Layout } from "./layout.js";

class Bar {
  static LIPSUM = "lorem ipsum dolor sit";

  #layout;

  constructor() {
    this.#layout = new Layout();
  }

  // instance method
  profile() {
    try {
      measureTime(() => {
        compile(this.#layout);
        this.#layout.renderWith(Bar.LIPSUM);
      });
    } catch (error) {
      if (error instanceof RangeError) return false;
      throw error;
    }
  }
}

// Execute code
new Bar().profile();
```

## Sass code using crasis ` ` `

```sass
@import "base"

.card
  display: inline-block
  margin: 0
  padding: 0

  &:hover
    color: #ab45ef;
```

## Block raw


```liquid
{%- assign foo = page.foo | bar: 'baz' -%}
{{ foo }}
```


## HTML using { % highlight % } with numbers


```html {linenos=true}

<html>
  <head>
    <meta charset="utf-8" />
    <title>Hello World</title>
  </head>
  <body>
    <p>Hello, World!</p>
  </body>
</html>
```


## Rust using { % highlight % } with numbers and marking lines


```rust {linenos=true hl_lines=[1,7,15,32]}

// main.rs

use std::collections::HashMap;

fn main() {

let workflow: HashMap<&str, HashMap<&str, Vec<&str>>> = HashMap::from([
(
"My Main Tech Stack",
HashMap::from([
("Languages", vec!["Rust", "Python", "Shell Script"]),
("Frontend", vec!["HTML", "CSS", "SASS", "Bootstrap"]),
("Database", vec!["PostGreSQL", "MySQL"]),
("Tools", vec!["VSCode", "Vim", "JetBrains IDEs", "Git"]),
("OS", vec!["Linux", "Windows"]),
]),
),
]);

let yt_link: &str = "https://www.youtube.com/c/williamcanin";

println!("Hello, World!");
println!("My name is William, and I am a programming and hacking enthusiast.");

for (key, value) in &workflow {
println!("{}:", key);
for (inner_key, inner_value) in value {
println!(" {}: {:?}", inner_key, inner_value);
}
}

println!("YouTube::> {}", yt_link);

}
```
