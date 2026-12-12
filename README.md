# [edenculver.net](https://edenculver.net/)

---

## Update Live Site

```bash
cd /var/www/Personal-Website/edenculver/
git pull

# if packages were updated
npm install

npm run build
# typically takes 2-3 minutes

sudo pm2 restart edenculver
```

---

## Database Operations

### Dump

```bash
cd /var/www/Personal-Website/
git pull
sudo -u postgres pg_dump edenculverdb > /var/www/Personal-Website/database/edenculverdb.sql
git add /var/www/Personal-Website/database/edenculverdb.sql
git commit -m "dump"
git push
```

### Log in

```bash
sudo -u postgres psql edenculverdb
```

### Common commands

```sql
\dt
\d table_name
select * from table_name;
begin;
insert into table_name (id, name) values (1, 'hello');
update table_name set name='world' where id=1;
delete from table_name where id=1;
commit;
```

## Restart API after server reboot

```bash
sudo pm2 resurrect
```

---

## Development

```bash
cd edenculver
npm run dev -- --open
```

## Development Standards

- TS variable naming in camelCase, except when using postgresql column names
- TS classes in PascalCase
- All postgresql tables and columns in snake_case
- All Tailwind classes sorted in this order:
    1.  Positioning
    2.  Margin - m- mx- my- mt- ml- mr- mb-
    3.  Border - border border-2- border-black rounded-
    4.  Size - min-w- w- max-w- min-h- h- max-h-
    5.  Background - bg
    6.  Padding - p
    7.  Text alignment, text size, font weight
    8.  Flex, gap, items, justify
    9.  Anything else, in alphabetical order

## Resources

[Heroicons](https://heroicons.com/)

---

## How To Deploy

See [how to deploy](./how to deploy.md)
