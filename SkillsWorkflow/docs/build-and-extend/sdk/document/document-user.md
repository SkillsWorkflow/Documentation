---
id: user
title: User
description: "User sub namespace of Document: the Document methods without the documentName parameter, plus getImages to get the image URLs of users."
sidebar_label: User

---

A sub namespace of Document, exclusive for user operations

---

:::note
The same methods that are presented in the Document Introduction but do not take the first param documentName, 
because you're already in a User document
:::
[Get Custom Fields](./#getcustomfields)
[Get Lookup](./#getlookup)
[Set Custom Fields](./#setcustomfields) 
[Update](./#update)

---

## getImages

#### Description

This method can be used to get users image url.

#### Method(s)

```javascript
1   declare function getImages(ids: string[]): string[];
```
<table className="custom-table">
    <thead>
        <tr>
            <th>Parameter</th>
            <th>Type</th>
            <th>Required</th>
            <th>Defaults</th>
            <th>Description</th>
        </tr>
    </thead>
    <tbody>
        <tr className="selected">
            <td><code>ids</code></td>
            <td>string[]</td>
            <td>true</td>
            <td></td>
            <td>Array of user ids</td> 
        </tr>
    </tbody>
</table>

#### Basic Usage

```javascript
SW.Document.User.getImages(["f6671567-67b2-430c-bf04-dc7a41e99395"]);
```