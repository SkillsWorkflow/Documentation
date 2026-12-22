---
id: de-cities
title: DE-Cities
description: "Extracts all cities. Each row returns the CityId, City, CountryId and Country columns."
sidebar_label: Cities
sidebar_position: 1
---

Extracts all cities.

## Endpoint

```
POST /api/v3/analytics/named-query/DE-Cities/dynamic-execute
```

## Parameters

This query has no parameters.

## Output Columns

| Column | Source Table | Source Column |
|--------|-------------|---------------|
| CityId | cit | Oid |
| City | cit | Name |
| CountryId | con | Oid |
| Country | con | Name |

## Source Tables

| Table | Alias | Join |
|-------|-------|------|
| City | cit | FROM |
| Country | con | FROM |

## Access

| Role | Administrative |
|------|---------------|
| CityRead | No |

*Version: 3 · Category: Data Extraction · System: No*
