---
id: de-usersadditionalinformation
title: DE-UsersAdditionalInformation
description: "Extracts the UserId and User of each user together with every column of the User_UserFields table."
sidebar_label: UsersAdditionalInformation
sidebar_position: 1
---

## Endpoint

```
POST /api/v3/analytics/named-query/DE-UsersAdditionalInformation/dynamic-execute
```

## Parameters

This query has no parameters.

## Output Columns

| Column | Source Table | Source Column |
|--------|-------------|---------------|
| UserId | usr | Oid |
| User | usr | Name |
| * | puf | * |

## Source Tables

| Table | Alias | Join |
|-------|-------|------|
| User | usr | FROM |
| User_UserFields | puf | LEFT JOIN |

## Access

| Role | Administrative |
|------|---------------|
| UserRead | No |

*Version: 4 · Category: Data Extraction · System: No*
