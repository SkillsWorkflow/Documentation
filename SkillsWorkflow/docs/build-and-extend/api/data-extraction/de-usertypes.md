---
id: de-usertypes
title: DE-UserTypes
description: "Extracts the user types. Each row returns the UserTypeId and UserType columns."
sidebar_label: UserTypes
sidebar_position: 1
---

Extracts the user types.

## Endpoint

```
POST /api/v3/analytics/named-query/DE-UserTypes/dynamic-execute
```

## Parameters

This query has no parameters.

## Output Columns

| Column | Source Table | Source Column |
|--------|-------------|---------------|
| UserTypeId | ust | Oid |
| UserType | ust | Name |

## Source Tables

| Table | Alias | Join |
|-------|-------|------|
| UserType | ust | FROM |

## Access

| Role | Administrative |
|------|---------------|
| UserTypeRead | No |

*Version: 3 · Category: Data Extraction · System: No*
